<template>
  <z-input placeholder="Please Input" suffix-icon="info"></z-input>
  <z-input placeholder="Please Input" prefix-icon="info"></z-input>
  <z-input placeholder="Please Input">
    <template #prefix>http(s)://</template>
    <template #suffix>.com</template>
  </z-input>
</template>
