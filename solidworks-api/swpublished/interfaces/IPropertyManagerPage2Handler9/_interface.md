---
type: interface
interface: IPropertyManagerPage2Handler9
docset: swpublished
deprecated: false
since_version: unknown
categories: [documents]
---

# IPropertyManagerPage2Handler9

Must be implemented by the add-in application to handle callbacks from IPropertyManagerPage2.

## Remarks

To use this interface:
- In a SOLIDWORKS VBA macro, you must reference the SOLIDWORKS exposed type libraries for add-in use type library specific to the version of SOLIDWORKS that you are running.
- In a SOLIDWORKS VB.NET or C# add-in, you must reference the SOLIDWORKS.interop.swpublished assembly and set ComVisibleAttribute to true (see ComVisibleAttribute in VB.NET or C# Macros and Add-ins).

For all unimplemented methods of this object, the add-in application can return E_NOTIMPL.

## Examples

To create a SOLIDWORKS .NET add-in that implements this interface, open in Visual Studio one of these projects:
- Visual Basic - SwVBAddin
- Visual C# - SwCSharpAddin

- [Create PropertyManager Page (VBA)](https://help.solidworks.com/2026/english/api/swpublishedapi/Create_PropertyManager_Page_Example_VB.htm)
