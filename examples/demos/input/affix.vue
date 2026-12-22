<template>
  <div>
    <z-input placeholder="请输入" suffix-icon="info"></z-input>
  </div>
  <div>
    <z-input placeholder="请输入" prefix-icon="info"></z-input>
  </div>
  <div>
    <z-input placeholder="请输入">
      <template #prefix>http(s)://</template>
      <template #suffix>.com</template>
    </z-input>
  </div>
</template>
