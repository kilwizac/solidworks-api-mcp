---
type: method
interface: IGtol
member: DeleteBelowFrameTextAt
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [dimensions]
---

# IGtol.DeleteBelowFrameTextAt

Deletes the specified text line in the below frame of this GTol.

## Signature

```csharp
System.Boolean DeleteBelowFrameTextAt(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 1-based index of the below frame text line to delete; -1 to delete all of the below frame text lines

## Return Value

True if text line successfully deleted, false if not

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IGTol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtol.html)

## See Also

- `IGtol.GetBelowFrameTextAt`
- `IGtol.GetBelowFrameTextLineCount`
- `IGtol.InsertBelowFrameTextAt`
- `IGtol.SetBelowFrameTextAt`
