---
type: interface
interface: IEnumDocuments2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core]
---

# IEnumDocuments2

Allows access to a documents enumeration.

## Remarks

For use in in-process DLLs only.

The list of IModelDoc2 objects in the IEnumDocuments2 object contains all open IModelDoc2 pointers, including IModelDoc2 objects opened as file references (for example, from an assembly or drawing). You can use IModelDoc2::Visible to determine if a particular document has its own window and is visible to the user.

## Examples

- [Get List of Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_of_Open_Documents_Example_CPlusPlus_COM.htm)
- [Traverse All Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Open_Documents_Example_CPlusPlus_COM.htm)

## Accessors

- `IEnumDocuments2.Clone`
- `ISldWorks.EnumDocuments2`
