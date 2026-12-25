---
type: property
interface: IIndentFeatureData
member: SelectionState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, selections]
readonly: false
---

# IIndentFeatureData.SelectionState

Gets or sets the side of the model to keep or remove.

## Signature

```csharp
System.Int32 SelectionState {get; set;}
```

## Return Value

Side of the model to keep or remove as defined in swIndentSelectionState_e

## Remarks

Setting this property inverts the side of the target body to indent.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
