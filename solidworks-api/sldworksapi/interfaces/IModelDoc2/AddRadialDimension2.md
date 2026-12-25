---
type: method
interface: IModelDoc2
member: AddRadialDimension2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, dimensions, documents, ui]
---

# IModelDoc2.AddRadialDimension2

Adds a radial dimension at the specified location for the selected item.

## Signature

```csharp
System.Object AddRadialDimension2(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): Dimension text location in meters
- `Y` (System.Double): Dimension text location in meters
- `Z` (System.Double): Dimension text location in meters

## Return Value

Dimension

## Remarks

You can only create radial dimensions on sketch segments in an active sketch.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AddDiameterDimension2`
- `IModelDoc2.AddDimension2`
- `IModelDoc2.AddHorizontalDimension2`
- `IModelDoc2.AddVerticalDimension2`
- `IModelDoc2.IAddDiameterDimension2`
- `IModelDoc2.IAddDimension2`
- `IModelDoc2.IAddHorizontalDimension2`
- `IModelDoc2.IAddRadialDimension2`
- `IModelDoc2.IAddVerticalDimension2`
- `IModelDocExtension.AddSymmetricDimension`
- `IDisplayDimension.ArcExtensionLineOrOppositeSide`
- `IModelDocExtension.AddSpecificDimension`
