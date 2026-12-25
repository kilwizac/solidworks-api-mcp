---
type: property
interface: IRibFeatureData2
member: DraftOutward
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.DraftOutward

Gets or sets whether the rib has an outward draft.

## Signature

```csharp
System.Boolean DraftOutward {get; set;}
```

## Return Value

True if the draft is outward, false if inward

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

This property is valid only when IRibFeatureData2::EnableDraft is set to true.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IRibFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRibFeatureData2.html)

## See Also

- `IRibFeatureData2.RefSketchIndex`
