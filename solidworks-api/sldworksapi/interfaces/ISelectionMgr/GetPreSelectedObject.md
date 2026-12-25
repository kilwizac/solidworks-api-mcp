---
type: method
interface: ISelectionMgr
member: GetPreSelectedObject
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, selections]
---

# ISelectionMgr.GetPreSelectedObject

Gets the preselected object when the preselection notify event is fired.

## Signature

```csharp
System.Object GetPreSelectedObject()
```

## Return Value

Preselected object

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get Preselected Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_CSharp.htm)
- [Get Preselected Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_VBNET.htm)
- [Get Preselected Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Preselected_Object_Example_VB.htm)

## See Also

- `DAssemblyDocEvents_UserSelectionPreNotifyEventHandler`
- `DDrawingDocEvents_UserSelectionPreNotifyEventHandler`
- `DPartDocEvents_UserSelectionPreNotifyEventHandler`
