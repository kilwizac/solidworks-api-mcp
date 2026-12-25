---
type: method
interface: IDrawingDoc
member: IAddChamferDim
returns: DisplayDimension
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.IAddChamferDim

Adds a chamfer dimension.

## Signature

```csharp
DisplayDimension IAddChamferDim(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X dimension
- `Y` (System.Double): Y dimension
- `Z` (System.Double): Z dimension

## Return Value

Pointer to the newly created chamfer dimension

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IDrawingDoc.AddChamferDim`
- `IDimension.GetSystemChamferValues`
