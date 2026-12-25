---
type: method
interface: IExtrudeFeatureData2
member: GetDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# IExtrudeFeatureData2.GetDepth

Gets the depth of the extrusion feature in the forward or reverse direction.

## Signature

```csharp
System.Double GetDepth(System.Boolean Forward)
```

## Parameters

- `Forward` (System.Boolean): True for forward feature direction, false for reverse

## Return Value

Depth of the extrusion

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IExtrudeFeatureData2.SetDepth`
