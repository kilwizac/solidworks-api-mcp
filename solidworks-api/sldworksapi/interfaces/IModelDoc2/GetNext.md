---
type: method
interface: IModelDoc2
member: GetNext
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetNext

Gets the next document opened in the current SOLIDWORKS Design session.

## Signature

```csharp
System.Object GetNext()
```

## Return Value

Next model document opened in the current SOLIDWORKS Design session

## Remarks

To traverse all documents open in this SOLIDWORKS Design session, ISldWorks::GetFirstDocument must have returned the first IModleDoc2 object that calls this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Determine If Document Is Dirty (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Document_is_Dirty_Example_VB.htm)
- [Get Names of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Open_Documents_Example_VB.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)

## See Also

- `IModelDoc2.IGetNext`
