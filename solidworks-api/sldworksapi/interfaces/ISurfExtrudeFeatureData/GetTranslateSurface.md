---
type: method
interface: ISurfExtrudeFeatureData
member: GetTranslateSurface
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfExtrudeFeatureData.GetTranslateSurface

Gets the translate surface setting for this extruded surface.

## Signature

```csharp
System.Boolean GetTranslateSurface(System.Boolean Fwd)
```

## Parameters

- `Fwd` (System.Boolean): True gets the translate surface setting in the forward direction, false gets it in the reverse direction

## Return Value

True if the translate surface setting is enabled, false if it is disabled

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP1 and later

## Examples

- [ISurfExtrudeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISurfExtrudeFeatureData.html)

## See Also

- `ISurfExtrudeFeatureData.SetTranslateSurface`
