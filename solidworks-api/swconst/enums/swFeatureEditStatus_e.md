---
type: enum
name: swFeatureEditStatus_e
docset: swconst
member_count: 3
categories: [constants]
---

# swFeatureEditStatus_e

Editing status of feature. Bitmask.

## Values

| Member | Value | Description |
|---|---|---|
| `swFeature_Editable` | 0 | Feature can be edited |
| `swFeature_NonEditable` | 1 | Feature cannot be edited |
| `swFeature_UnderEditing` | 2 | If the feature is a sketch, then the sketch is already being edited |

## Remarks

Although swFeatureEditStatus_e is a bitmask, you currently cannot combine its mutually exclusive enumerators.
