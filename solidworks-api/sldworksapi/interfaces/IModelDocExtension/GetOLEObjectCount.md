---
type: method
interface: IModelDocExtension
member: GetOLEObjectCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, ui]
---

# IModelDocExtension.GetOLEObjectCount

Gets the number of OLE objects.

## Signature

```csharp
System.Int32 GetOLEObjectCount(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Options as defined in swOleObjectOptions_e

## Return Value

Number of OLE objects

## Remarks

Call this method before calling IModelDocExtension::IGetOLEObjects.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Determine if OLE Objects Are Linked or Embedded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_OLE_Objects_are_Linked_or_Embedded_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateOLEObject`
- `IModelDocExtension.GetOLEObjects`
- `IModelDocExtension.ICreateOLEObject`
- `IModelDocExtension.IGetOLEObjects`
- `IModelDocExtension.InsertObjectFromFile`
