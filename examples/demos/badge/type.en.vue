<template>
  <div>
    <z-badge :value="5" type="primary">
      <z-button>Primary</z-button>
    </z-badge>
    <z-badge :value="5" type="success">
      <z-button>Success</z-button>
    </z-badge>
    <z-badge :value="5" type="warning">
      <z-button>Warning</z-button>
    </z-badge>
    <z-badge :value="5" type="ether">
      <z-button>Ether</z-button>
    </z-badge>
    <z-badge :value="5" type="ice">
      <z-button>Ice</z-button>
    </z-badge>
  </div>
  <div>
    <z-badge is-dot type="primary">
      <z-button>Primary</z-button>
    </z-badge>
    <z-badge is-dot type="success">
      <z-button>Success</z-button>
    </z-badge>
    <z-badge is-dot type="warning">
      <z-button>Warning</z-button>
    </z-badge>
    <z-badge is-dot type="ether">
      <z-button>Ether</z-button>
    </z-badge>
    <z-badge is-dot type="ice">
      <z-button>Ice</z-button>
    </z-badge>
  </div>
</template>

<style scoped>
.z-badge + .z-badge {
  margin-left: 40px;
}
</style>
