<template>
  <z-form>
    <z-form-item label="直接放">
      <z-button>重置</z-button>
      <z-button>保存</z-button>
    </z-form-item>
    <z-form-item label="包一层">
      <div data-testid="form-nested">
        <z-button>重置</z-button>
        <z-button>保存</z-button>
      </div>
    </z-form-item>
  </z-form>
  <z-collapse>
    <z-collapse-item title="直接放" name="1">
      <template #extra>
        <z-button size="small">编辑</z-button>
        <z-button size="small">删除</z-button>
      </template>
    </z-collapse-item>
    <z-collapse-item title="包一层" name="2">
      <template #extra>
        <div data-testid="extra-nested">
          <z-button size="small">编辑</z-button>
          <z-button size="small">删除</z-button>
        </div>
      </template>
    </z-collapse-item>
  </z-collapse>
</template>
