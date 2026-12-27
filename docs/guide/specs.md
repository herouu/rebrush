<script lang="ts" setup>
import { keyOf, RDetails, RKey, RTabItem, RTabs } from '@herouu/rebrush'

const data = [{ [RKey]: 'darwin', name: 'macOS' }, { [RKey]: 'win32', name: 'Windows' }]
</script>

# 规范

Rebrush 的大多数组件都遵循相似的规范，理解这些规范可以帮助你更快上手开发。

## 列表渲染

对于列表项组件（包括 `RCarouselItem`、`RCheckbox`、`RTabItem` 以及 `RTable` 的 `rows`），每个渲染项的唯一 key 值可以采用以下任意形式：

- `string | number`, which is the key of the rendered item. This means that keeping keys consistent can lead to better performance in list sorting, deletion, etc.
     - Recommended to use all lowercase letters and hyphens and underscores as keys.

    <RDetails>
      <template #summary>查看代码</template>

    ```vue
    <script lang="ts" setup>
    import { RTabItem, RTabs } from '@herouu/rebrush'
    </script>

    <template>
      <RTabs>
        <RTabItem value="alice" />
        <RTabItem value="bob" />
      </RTabs>
    </template>
    ```

    </RDetails>

    <RTabs>
      <RTabItem value="alice" />
      <RTabItem value="bob" />
    </RTabs>

- `RValue`. which refers to an object that implement `{ [import('@herouu/rebrush').RKey]: string | number }`, where the property value of `RKey` is the unique key of the rendered item. This allows you to map data directly to a list and pass it to the component.
    - You can use the utility function `keyOf` to map an `RValue` to key that can be used for list rendering.

    <RDetails>
      <template #summary>查看代码</template>

    ```vue
    <script lang="ts" setup>
    import { keyOf, RKey, RTabItem, RTabs } from '@herouu/rebrush'

    const data = [{ [RKey]: 'darwin', name: 'macOS' }, { [RKey]: 'win32', name: 'Windows' }]
    </script>

    <template>
      <RTabs>
        <RTabItem v-for="item in data" :key="keyOf(item)" :value="item">
          <template #anchor>{{ item.name }}</template>
        </RTabItem>
      </RTabs>
    </template>
    ```

    </RDetails>

    <RTabs>
      <RTabItem v-for="item in data" :key="keyOf(item)" :value="item">
        <template #anchor>{{ item.name }}</template>
      </RTabItem>
    </RTabs>

::: info

`RTableColumn` will be also rendered in a similar way although it only supports `name` in `string`.

:::

你也可以在自定义组件中使用类似机制，调用 `useList` 和 `useListItem`。为了保持渲染顺序，只需在子组件中声明并传递 `ListItemProps` 的 `rIndex`。

## 受控与非受控组件

在 Rebrush 中，所有支持 `v-model` 的组件也支持不绑定相关属性和事件，这意味着：

- You can completely not bind the property and event, and the value will be controlled internally. At this time, the component can still maintain the value correctly, for example, when it is used in form submission;
- You can just bind the property (which could be static), then the value will be used as the **default value** of the one inside the component. The property inside the component will be updated when the bound value is updated;
- You can just bind the event. It will be triggered normally when the property inside the component is updated;
- You can bind both the property and the event through `v-model` at the same time, and the property inside the component will be synchronized with the bound value.

你也可以在自定义组件中使用 `useLocal` 实现类似机制。

## 可渲染内容

除了通过渲染函数和模板创建组件外，部分组件还支持组合式 API，例如 `useConfirm` 和 `useToast`。它们都返回一个函数，并接受两个参数：

```ts
import type { ComponentProps, ComponentRenderable } from '@herouu/rebrush'

export declare function useConfirm(): (
  renderable: ComponentRenderable<typeof RConfirm>,
  props?: ComponentProps<typeof RConfirm>,
) => Promise<boolean>

export declare function useToast(): (
  renderable: ComponentRenderable<typeof RToast>,
  props?: ComponentProps<typeof RToast>,
) => void
```

`props` 会作为组件的 props 传入，`renderable` 用于控制插槽内容，`renderable` 可以是以下任意类型：

- `undefined | null`: means the slot will be left empty;

  ```ts
  import { useToast } from '@herouu/rebrush'

  const toast = useToast()

  toast()
  ```

- `string | number | boolean`: will be rendered directly;

  ```ts
  import { useToast } from '@herouu/rebrush'

  const toast = useToast()

  toast('Done')
  ```

- A function that returns the above values or `VNode`: will be called when rendering, and its return value will be rendered with the same logic;

  ```tsx
  import { RLink, useToast } from '@herouu/rebrush'

  const toast = useToast()

  toast(() => <RLink>Expand</RLink>)
  ```

- An object, each of whose properties is the above value or function: the keys will be used as the slot names to match the slots.

  ```tsx
  import { RRate, useConfirm } from '@herouu/rebrush'

  const confirm = useConfirm()

  confirm({
    header: 'Enjoying Rebrush?',
    default: () => <RRate />
  })
  ```
