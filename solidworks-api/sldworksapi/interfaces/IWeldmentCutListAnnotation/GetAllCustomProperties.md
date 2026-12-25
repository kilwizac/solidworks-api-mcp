---
type: method
interface: IWeldmentCutListAnnotation
member: GetAllCustomProperties
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions]
---

# IWeldmentCutListAnnotation.GetAllCustomProperties

Gets the list of available custom properties that could be used for a custom properties column in this weldment cut list table annotation.

## Signature

```csharp
System.Object GetAllCustomProperties()
```

## Return Value

Array of strings of available custom properties

## Remarks

The list of available custom properties includes all of the items in the weldment cut list table, which includes items from the file summary items and file custom properties that have been set.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Weldment Cut List Feature and Annotations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Cut-list_Feature_and_Annotations_Example_VB.htm)
- [Get Weldment Cut List Feature and Annotations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Cut-list_Feature_and_Annotations_Example_VBNET.htm)
- [Get Weldment Cut List Feature and Annotations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Weldment_Cut-list_Feature_and_Annotations_Example_CSharp.htm)

## See Also

- `IWeldmentCutListAnnotation.GetAllCustomPropertiesCount`
- `IWeldmentCutListAnnotation.IGetAllCustomProperties`
- `IWeldmentCutListAnnotation.GetColumnCustomProperty`
- `IWeldmentCutListAnnotation.SetColumnCustomProperty`
