---
type: method
interface: IDisplayData
member: IGetLineAtIndex3
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP3
categories: [documents]
---

# IDisplayData.IGetLineAtIndex3

Gets information for the specified line.

## Signature

```csharp
System.Double IGetLineAtIndex3(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the desired line where the index begins at 0

## Return Value

- in-process, unmanaged C++: Pointer to an array of doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The return value is the following array of doubles:

```
[ color, lineType, lineStyle, lineWeight, startPt[3], endPt[3] ]
```

where:

| color | COLORREF returned as an integer; return value can be 0 or -1 for default color |
|---|---|
| lineType | Line type as defined in swLineTypes_e |
| lineStyle | Line style as defined in swLineStyles_e |
| lineWeight | Line thickness as defined in swLineWeights_e |
| startPt[3] | x, y, z line start point |
| endPt[3] | x, y, z line end point |

## Availability

SOLIDWORKS 2008 SP3, Revision Number 16.3

## See Also

- `IDisplayData.GetLineAtIndex3`
- `IDisplayData.GetLineCount`
