---
type: method
interface: IGtol
member: SetBelowFrameTextAt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.SetBelowFrameTextAt

Edits or inserts a text line at the specified below frame line index of this GTol.

## Signature

```csharp
System.Boolean SetBelowFrameTextAt(System.Int32 Index, System.String Text, System.Boolean Overwrite)
```

## Parameters

- `Index` (System.Int32): 1-based line index at which to edit or insert text
- `Text` (System.String): New text
- `Overwrite` (System.Boolean): True to overwrite the text at Index; false to insert a new line at Index

## Return Value

True if the text is successfully edited or inserted, false if not

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

See Set Text in Datum Tags and GTols examples in IGTol.

## See Also

- `IGtol.DeleteBelowFrameTextAt`
- `IGtol.GetBelowFrameTextAt`
- `IGtol.GetBelowFrameTextLineCount`
- `IGtol.InsertBelowFrameTextAt`
