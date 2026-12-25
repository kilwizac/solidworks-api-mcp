---
type: method
interface: IModelDoc2
member: EditUnsuppress2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditUnsuppress2

Unsuppresses the selected feature or component.

## Signature

```csharp
System.Boolean EditUnsuppress2()
```

## Return Value

True if the selected feature or component is unsuppressed, false if not

## Remarks

This routine is identical to the obsoleted IModelDoc2::EditUnsuppress. The version number was incremented to allow VB applications to take advantage of information not available in the obsoleted IPartDoc::EditUnsuppress.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Set and Get Sheet Metal Part's Persistent Reference IDs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_CSharp.htm)
- [Set and Get Sheet Metal Part's Persistent Reference IDs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_VBNET.htm)
- [Set and Get Sheet Metal Part's Persistent Reference IDs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_and_Get_Sheet_Metal_Part's_Persistent_Reference_IDs_Example_VB.htm)

## See Also

- `IModelDoc2.EditSuppress2`
- `IModelDoc2.EditUnsuppressDependent2`
