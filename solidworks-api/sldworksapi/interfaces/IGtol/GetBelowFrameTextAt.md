---
type: method
interface: IGtol
member: GetBelowFrameTextAt
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.GetBelowFrameTextAt

Gets the specified line of text in this GTol.

## Signature

```csharp
System.String GetBelowFrameTextAt(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 1-based index of the line whose text to get

## Return Value

Below frame line of text

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IGTol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtol.html)

## See Also

- `IGtol.DeleteBelowFrameTextAt`
- `IGtol.GetBelowFrameTextLineCount`
- `IGtol.InsertBelowFrameTextAt`
- `IGtol.SetBelowFrameTextAt`
