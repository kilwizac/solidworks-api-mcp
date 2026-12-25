---
type: method
interface: IModelViewManager
member: AddSnapShot
returns: SnapShot
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# IModelViewManager.AddSnapShot

Creates a snapshot with the specified name of an assembly.

## Signature

```csharp
SnapShot AddSnapShot(System.String SnapShotName)
```

## Parameters

- `SnapShotName` (System.String):

  - Name of the snapshot

  - or -

  - "" to give a default name of "Snapn"

  - or -

  - "?" to open the Name Snapshot dialog box

## Return Value

ISnapShot

## Remarks

This method is valid only for assemblies.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Open Assembly in Large Design Review Mode (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VB.htm)
- [Open Assembly in Large Design Review Mode (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_VBNET.htm)
- [Open Assembly in Large Design Review Mode (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Open_Assembly_in_Large_Design_Review_Mode_Example_CSharp.htm)

## See Also

- `IModelViewManager.DeleteSnapShot`
- `IModelViewManager.GetSnapShot`
- `IModelViewManager.GetSnapShots`
