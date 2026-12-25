---
type: method
interface: IModelDoc2
member: GetBendState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetBendState

Gets the current bend state of a sheet metal part.

## Signature

```csharp
System.Int32 GetBendState()
```

## Return Value

Current state of sheet metal bends as defined in swSMBendState_e

## Remarks

| If... | Then... |
|---|---|
| A part with bend information is being edited in context of the assembly (see IAssemblyDoc::EditPart2) | The bend state for that part is returned. |
| This method is run on a part without bend information or directly on an assembly | swSMBendStateNone is returned, and the return status is S_false (COM only). |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Flatten Sheet Metal Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Flatten_Sheet_Metal_Part_Example_VB.htm)

## See Also

- `IModelDoc2.SetBendState`
