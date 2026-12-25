---
type: property
interface: IEquationMgr
member: LinkToFile
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, file-io]
readonly: false
---

# IEquationMgr.LinkToFile

Gets or sets whether the equation is linked to an exported equation text (.txt) file.

## Signature

```csharp
System.Boolean LinkToFile {get; set;}
```

## Return Value

True if the equation is linked to an exported equation text (.txt) file, false if not

## Remarks

The setter of this property works only after you have set IEquationMgr::FilePath.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Pack and Go Part and Linked Equation (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_CSharp.htm)
- [Pack and Go Part and Linked Equation (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_vbnet.htm)
- [Pack and Go Part and Linked Equation (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Pack_and_Go_Part_and_Linked_Equation_Example_vb.htm)
- [Example on the help page of IEquationMgr.LinkToFile](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IEquationMgr~LinkToFile.html)

## See Also

- `IEquationMgr.UpdateValuesFromExternalEquationFile`
