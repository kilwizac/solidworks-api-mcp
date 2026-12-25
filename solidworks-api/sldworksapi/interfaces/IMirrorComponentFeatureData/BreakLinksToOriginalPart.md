---
type: property
interface: IMirrorComponentFeatureData
member: BreakLinksToOriginalPart
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [assemblies, features, parts]
readonly: false
---

# IMirrorComponentFeatureData.BreakLinksToOriginalPart

Gets or sets whether to break links between opposite-hand components and original components.

## Signature

```csharp
System.Boolean BreakLinksToOriginalPart {get; set;}
```

## Return Value

True to break links, false (default) to not

## Remarks

This property is valid only if IMirrorComponentFeatureData::CreateDerivedConfigurations is false.

If you set this property to true, then changes made to the original component do not propagate to the opposite-hand version.

## Availability

SOLIDWORKS 2020 SP0 and later

## Examples

- [IMirrorComponentFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IMirrorComponentFeatureData.html)
