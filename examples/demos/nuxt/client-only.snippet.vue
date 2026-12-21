<template>
  <ClientOnly>
    <z-select v-model="lang">
      <z-option value="zh-cn" label="简体中文"></z-option>
      <z-option value="en" label="English"></z-option>
    </z-select>
  </ClientOnly>
</template>
