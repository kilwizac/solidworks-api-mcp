---
type: property
interface: IDimXpertManager
member: TreeDisplay
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: false
---

# IDimXpertManager.TreeDisplay

Gets the organization of the DimXpertManager tab information: by annotation, by features, or flat.

## Signature

```csharp
System.Int32 TreeDisplay {get; set;}
```

## Return Value

Type of tree display as defined in swDimXpertTreeDisplay_e

## Remarks

This property corresponds to a Tree Display menu item when the right-mouse-button is clicked on a schema in the DimXpertManager tab.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpertManager Info (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VB.htm)
- [Get DimXpertManager Info (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_DimXpertManager_Info_Example_VBNET.htm)
