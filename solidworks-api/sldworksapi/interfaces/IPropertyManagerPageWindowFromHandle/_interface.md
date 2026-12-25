---
type: interface
interface: IPropertyManagerPageWindowFromHandle
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IPropertyManagerPageWindowFromHandle

Allows you to access a PropertyManager page .NET control.

## Remarks

The add-in that deploys a .NET control in a PropertyManager page must implement the event handler IPropertyManagerPage2Handler8::OnWindowFromHandleControlCreated. SOLIDWORKS populates the arguments of this handler when it attempts to create a .NET control on the PropertyManager page.

If SOLIDWORKS is unable to create a .NET control, it passes Status = false in the handler. When Status = false, the handler must return an action to take as defined in swHandleWindowFromHandleCreationFailure_e.

See Using PropertyManagerPage2 and the Related Objects for more information.

## Examples

- [Add .NET Controls to SOLIDWORKS using an Add-in (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SOLIDWORKS_Using_an_Add-in_Example_CSharp.htm)
- [Add .NET Controls to SOLIDWORKS using an Add-in (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_.NET_Controls_to_SolidWorks_Using_an_Add-in_Example_VBNET.htm)

## Accessors

- `IPropertyManagerPage2.AddControl`
- `IPropertyManagerPage2.IAddControl`
