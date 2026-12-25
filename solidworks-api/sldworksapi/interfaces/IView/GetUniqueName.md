---
type: method
interface: IView
member: GetUniqueName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [drawings, ui]
---

# IView.GetUniqueName

Gets the unique name of this section view.

## Signature

```csharp
System.String GetUniqueName()
```

## Return Value

Name of this section view

## Remarks

Before selecting a specific section view using IModelDocExtension::SelectByID2, call this method to get the unique name of the section view in "Drawing Viewnumber" format.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Get Unique Name of Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Unique_Name_of_Section_View_Example_VB.htm)
- [Get Unique Name of Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Unique_Name_of_Section_View_Example_VBNET.htm)
- [Get Unique Name of Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Unique_Name_of_Section_View_Example_CSharp.htm)

## See Also

- `IView.GetName2`
