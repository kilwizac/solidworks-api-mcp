---
type: method
interface: IModelDoc2
member: IAddVerticalDimension2
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, dimensions, documents, ui]
---

# IModelDoc2.IAddVerticalDimension2

Creates a vertical dimension for the currently selected entities at the specified location.

## Signature

```csharp
DisplayDimension IAddVerticalDimension2(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): Dimension text location in meters
- `Y` (System.Double): Dimension text location in meters
- `Z` (System.Double): Dimension text location in meters

## Return Value

Newly created dimension

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.AddDiameterDimension2`
- `IModelDoc2.AddDimension2`
- `IModelDoc2.AddHorizontalDimension2`
- `IModelDoc2.AddRadialDimension2`
- `IModelDoc2.AddVerticalDimension2`
- `IModelDoc2.IAddDiameterDimension2`
- `IModelDoc2.IAddDimension2`
- `IModelDoc2.IAddHorizontalDimension2`
- `IModelDoc2.IAddRadialDimension2`
- `IModelDocExtension.AddSymmetricDimension`
