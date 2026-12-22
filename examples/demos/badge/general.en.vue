<template>
  <z-badge :value="1">
    <z-button>Mail</z-button>
  </z-badge>
  <z-badge :value="42">
    <z-button>Commission</z-button>
  </z-badge>
  <z-badge value="99+">
    <z-button>Shop</z-button>
  </z-badge>
</template>

<style scoped>
.z-badge + .z-badge {
  margin-left: 40px;
}
</style>
