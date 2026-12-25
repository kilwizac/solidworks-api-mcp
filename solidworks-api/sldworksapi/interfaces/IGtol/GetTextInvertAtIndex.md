---
type: method
interface: IGtol
member: GetTextInvertAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IGtol.GetTextInvertAtIndex

Gets the specified text item's invert flag.

## Signature

```csharp
System.Int32 GetTextInvertAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the piece of text

## Return Value

Invert flag for the specified text item

## Remarks

The invert flag specifies whether the text has been mirrored (reflected) about the X axis. Reflection is applied after text rotation.

## See Also

- `IGtol.GetTextAngleAtIndex`
- `IGtol.GetTextAtIndex`
- `IGtol.GetTextCount`
- `IGtol.GetTextFont`
- `IGtol.GetTextHeightAtIndex`
- `IGtol.GetTextPoint`
- `IGtol.GetTextPositionAtIndex`
- `IGtol.GetTextRefPositionAtIndex`
- `IGtol.IGetTextPoint`
- `IGtol.IGetTextPositionAtIndex`
