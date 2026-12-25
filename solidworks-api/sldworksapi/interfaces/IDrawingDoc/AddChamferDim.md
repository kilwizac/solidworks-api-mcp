---
type: method
interface: IDrawingDoc
member: AddChamferDim
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.AddChamferDim

Adds a chamfer dimension.

## Signature

```csharp
System.Object AddChamferDim(System.Double X, System.Double Y, System.Double Z)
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

- `IDrawingDoc.IAddChamferDim`
- `IDimension.GetSystemChamferValues`
