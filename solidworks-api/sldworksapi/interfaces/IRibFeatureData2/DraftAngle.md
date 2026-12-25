---
type: property
interface: IRibFeatureData2
member: DraftAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# IRibFeatureData2.DraftAngle

Gets or sets the draft angle for the rib.

## Signature

```csharp
System.Double DraftAngle {get; set;}
```

## Return Value

Angle for the draft

## Remarks

Changing the value of this property does not affect geometry until IFeature::ModifyDefinition or IFeature::IModifyDefinition2 is called.

This property is valid only when IRibFeatureData2::EnableDraft is set to true.

## Availability

SOLIDWORKS 2001Plus SP0 and later

## Examples

- [IRibFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRibFeatureData2.html)

## See Also

- `IRibFeatureData2.RefSketchIndex`
