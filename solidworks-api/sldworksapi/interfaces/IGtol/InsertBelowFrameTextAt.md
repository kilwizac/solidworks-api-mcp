---
type: method
interface: IGtol
member: InsertBelowFrameTextAt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.InsertBelowFrameTextAt

Inserts the specified text at the specified line index in the below frame of this GTol.

## Signature

```csharp
System.Boolean InsertBelowFrameTextAt(System.Int32 Index, System.String Text)
```

## Parameters

- `Index` (System.Int32): 1-based index where to insert the line of Text in the below frame
- `Text` (System.String): Text to insert

## Return Value

True if text line successfully inserted, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See Set Text in Datum Tags and GTols examples in IGTol.

## See Also

- `IGtol.DeleteBelowFrameTextAt`
- `IGtol.GetBelowFrameTextAt`
- `IGtol.GetBelowFrameTextLineCount`
- `IGtol.SetBelowFrameTextAt`
