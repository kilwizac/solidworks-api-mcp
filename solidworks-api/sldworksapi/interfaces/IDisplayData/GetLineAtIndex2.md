---
type: method
interface: IDisplayData
member: GetLineAtIndex2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [documents]
---

# IDisplayData.GetLineAtIndex2

Obsolete. Superseded by DislayData::GetLineAtIndex3.

## Signature

```csharp
System.Object GetLineAtIndex2(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the desired line where the index begins at zero

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

```
[ color, lineType, Unused, Unused, startPt[3], endPt[3] ]
```

where:

| color | COLORREF returned as an integer; return value can be 0 or -1 for default color |
|---|---|
| lineType | Line type as defined in swLineTypes_e |
| startPt[3] | x, y, z line start point |
| endPt[3] | x, y, z line end point |

## See Also

- `IDisplayData.IGetLineAtIndex2`
- `IDisplayData.GetLineCount`
