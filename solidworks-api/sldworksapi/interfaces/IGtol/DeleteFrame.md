---
type: method
interface: IGtol
member: DeleteFrame
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.DeleteFrame

Deletes the specified frame from this Gtol.

## Signature

```csharp
System.Boolean DeleteFrame(System.Int32 FrameNum)
```

## Parameters

- `FrameNum` (System.Int32): One-based index of Gtol to delete

## Return Value

True if successfully deleted, false if not

## Remarks

This method is valid only if this Gtol was created in SOLIDWORKS 2022 or later.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
