---
type: method
interface: IGtol
member: IGetTriangleAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IGtol.IGetTriangleAtIndex

Gets the triangle at the specified index.

## Signature

```csharp
System.Double IGetTriangleAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the piece of text

## Return Value

- in-process, unmanaged C++: Pointer to an array of doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The return value is the following array of doubles:

```
[ vertexPt1[3], vertexPt2[3], vertexPt3[3], isFilled, lineType ]
```

where:

vertexPt1[3] = First XYZ vertex point

vertexPt2[3] = Second XYZ vertex point

vertexPt3[3] = Third XYZ vertex point

isFilled = Boolean returned as a double and is True if the triangle is filled, false if not

lineType = Line type (see swLineTypes_e)

## See Also

- `IGtol.GetTriangleAtIndex`
- `IGtol.GetTriangleCount`
