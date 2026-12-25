---
type: property
interface: IMirrorComponentFeatureData
member: ComponentsToInstanceAlignToComponentOrigin
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features]
readonly: false
---

# IMirrorComponentFeatureData.ComponentsToInstanceAlignToComponentOrigin

Gets or sets the array of components whose orientation axes align to origins.

## Signature

```csharp
System.Object ComponentsToInstanceAlignToComponentOrigin {get; set;}
```

## Return Value

Array of IComponent2

## Remarks

This property is valid only for components for which you are not creating opposite-hand versions. Use IMirrorComponentFeatureData::OppositeHandComponents to specify components for which you are creating opposite-hand versions.

Use IMirrorComponentFeatureData::ComponentOrientationsAlignToComponentOrigin to specify the orientation of each component in this array.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)
