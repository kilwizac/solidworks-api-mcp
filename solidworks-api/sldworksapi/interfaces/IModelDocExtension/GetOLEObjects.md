---
type: method
interface: IModelDocExtension
member: GetOLEObjects
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, ui]
---

# IModelDocExtension.GetOLEObjects

Get the OLE objects.

## Signature

```csharp
System.Object GetOLEObjects(System.Int32 Options)
```

## Parameters

- `Options` (System.Int32): Options as defined in swOleObjectOptions_e

## Return Value

Array of the OLE objects

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Determine if OLE Objects Are Linked or Embedded (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_OLE_Objects_are_Linked_or_Embedded_Example_VB.htm)

## See Also

- `IModelDocExtension.CreateOLEObject`
- `IModelDocExtension.GetOLEObjectCount`
- `IModelDocExtension.ICreateOLEObject`
- `IModelDocExtension.IGetOLEObjects`
- `IModelDocExtension.InsertObjectFromFile`
