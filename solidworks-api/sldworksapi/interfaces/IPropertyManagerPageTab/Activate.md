---
type: method
interface: IPropertyManagerPageTab
member: Activate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [ui]
---

# IPropertyManagerPageTab.Activate

Activates this tab in the PropertyManager page.

## Signature

```csharp
System.Boolean Activate()
```

## Return Value

True if successful, false if not

## Remarks

You can only use this method to set properties on the PropertyManager page before it is displayed or while it is closed. See IPropertyManagerPage2::Show2 and IPropertyManagerPage2::Close.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Activate PropertyManager Page Tab (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Property_Manager_Page_Tab_Example_VB.htm)
- [Activate PropertyManager Page Tab (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Property_Manager_Page_Tab_Example_VBNET.htm)
- [Activate PropertyManager Page Tab (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Activate_Property_Manager_Page_Tab_Example_CSharp.htm)
