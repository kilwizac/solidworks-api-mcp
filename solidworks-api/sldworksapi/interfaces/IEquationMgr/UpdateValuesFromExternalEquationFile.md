---
type: method
interface: IEquationMgr
member: UpdateValuesFromExternalEquationFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP1
categories: [documents, file-io]
---

# IEquationMgr.UpdateValuesFromExternalEquationFile

Updates equations dependent on a linked equation file and ensures that the linked equation file exists and updates its current path, if necessary.

## Signature

```csharp
System.Boolean UpdateValuesFromExternalEquationFile()
```

## Return Value

True if the equations are updated, false if not

## Availability

SOLIDWORKS 2014 SP1, Revision Number 22.1

## Examples

- [Pack and Go Part and Linked Equation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_CSharp.htm)
- [Pack and Go Part and Linked Equation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_vbnet.htm)
- [Pack and Go Part and Linked Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_vb.htm)

## See Also

- `IEquationMgr.LinkToFile`
- `IEquationMgr.FilePath`
