<template>
  <div>
    <z-input placeholder="Please Input" suffix-icon="info"></z-input>
  </div>
  <div>
    <z-input placeholder="Please Input" prefix-icon="info"></z-input>
  </div>
  <div>
    <z-input placeholder="Please Input">
      <template #prefix>http(s)://</template>
      <template #suffix>.com</template>
    </z-input>
  </div>
</template>
