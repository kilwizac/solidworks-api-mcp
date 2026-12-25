---
type: method
interface: IDatumTag
member: IGetTextPositionAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IDatumTag.IGetTextPositionAtIndex

Gets the text item's offset relative to note's text point.

## Signature

```csharp
System.Double IGetTextPositionAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the text; index begins at 0

## Return Value

Pointer to an array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ textPtX, textPtY, textPtZ ]

where these text position values are offset values from the origin of this datum tag object.

Call IDatumTag::GetTextCount before calling this method.

## See Also

- `IDatumTag.GetTextPositionAtIndex`
- `IDatumTag.GetTextAngleAtIndex`
- `IDatumTag.GetTextAtIndex`
- `IDatumTag.GetTextCount`
- `IDatumTag.GetTextHeightAtIndex`
- `IDatumTag.GetTextInvertAtIndex`
