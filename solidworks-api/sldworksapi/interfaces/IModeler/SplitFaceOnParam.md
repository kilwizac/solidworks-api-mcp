---
type: method
interface: IModeler
member: SplitFaceOnParam
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# IModeler.SplitFaceOnParam

Splits and retrieves the faces on the U or V parameter

## Signature

```csharp
System.Object SplitFaceOnParam(System.Object Facedisp, System.Int32 UVFlag, System.Double Parameter, out System.Boolean Status)
```

## Parameters

- `Facedisp` (System.Object): Face to split
- `UVFlag` (System.Int32): Parametric axis; either swSplitFaceOnParamU or swSplitFaceOnParamV
- `Parameter` (System.Double): Position along the parametric axis at which the split is performed
- `Status` (System.Boolean): True if the operation was successful, false if

## Return Value

Array of new faces

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IModeler.ISplitFaceOnParam2`
- `IModeler.ISplitFaceOnParamCount2`
