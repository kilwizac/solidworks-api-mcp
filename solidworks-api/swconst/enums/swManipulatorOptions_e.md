---
type: enum
name: swManipulatorOptions_e
docset: swconst
member_count: 2
categories: [constants]
---

# swManipulatorOptions_e

Manipulator options. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swManipulatorOpts_Default` | 0 | Manipulators created using the SOLIDWORKS API are deleted when a component is modified or deleted in the context of an assembly NOTE: This is the default behavior. |
| `swManipulatorOpts_KeepAfterComponentModify` | 1 | Manipulators are not deleted when a component is modified or deleted in the context of an assembly |
