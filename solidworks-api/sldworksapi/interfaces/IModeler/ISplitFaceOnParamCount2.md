---
type: method
interface: IModeler
member: ISplitFaceOnParamCount2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IModeler.ISplitFaceOnParamCount2

Sets up and counts the number of new faces split on the U or V parameter.

## Signature

```csharp
System.Int32 ISplitFaceOnParamCount2(Face2 Facedisp, System.Int32 UVFlag, System.Double Parameter, out System.Boolean Status)
```

## Parameters

- `Facedisp` (Face2): Face to split
- `UVFlag` (System.Int32): Parametric axis; either swSplitFaceOnParamU or swSplitFaceOnParamV
- `Parameter` (System.Double): Position along the parametric axis at which the split will be performed
- `Status` (System.Boolean): True if the operation was successful, false if not

## Return Value

Number of new faces

## Remarks

The split is defined by calling this method. Then, you can retrieve the list of new faces by using IModeler::ISplitFaceOnParam2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.SplitFaceOnParam`
