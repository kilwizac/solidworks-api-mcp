---
type: method
interface: IGtol
member: GetFrame
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.GetFrame

Gets the Gtol frame at the specified index.

## Signature

```csharp
System.Object GetFrame(System.Int32 FrameIndex)
```

## Parameters

- `FrameIndex` (System.Int32): One-based index of Gtol frame to retrieve

## Return Value

IGtolFrame

## Remarks

This method is valid only if this Gtol was created in SOLIDWORKS 2022 or later.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
