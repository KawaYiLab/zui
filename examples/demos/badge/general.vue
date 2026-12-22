<template>
  <z-badge :value="1">
    <z-button>邮件</z-button>
  </z-badge>
  <z-badge :value="42">
    <z-button>委托</z-button>
  </z-badge>
  <z-badge value="99+">
    <z-button>商店</z-button>
  </z-badge>
</template>

<style scoped>
.z-badge + .z-badge {
  margin-left: 40px;
}
</style>
