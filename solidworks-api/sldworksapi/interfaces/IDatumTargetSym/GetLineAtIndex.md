---
type: method
interface: IDatumTargetSym
member: GetLineAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IDatumTargetSym.GetLineAtIndex

Gets information for the specified line.

## Signature

```csharp
System.Object GetLineAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the line; index begins at 0

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ lineType, startPt[3], endPt[3] ]

where:

| lineType | Line type as defined in swLineTypes_e |
|---|---|
| startPt[3] | XYZ line start point |
| endPt[3] | XYZ line end point |

## See Also

- `IDatumTargetSym.GetLineCount`
- `IDatumTargetSym.IGetLineAtIndex`
