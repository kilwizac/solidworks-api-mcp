---
type: method
interface: ISldWorks
member: RunMacro
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [core, documents, ui]
---

# ISldWorks.RunMacro

Obsolete. Superseded by ISldWorks::RunMacro2.

## Signature

```csharp
System.Boolean RunMacro(System.String FilePathName, System.String ModuleName, System.String ProcedureName)
```

## Parameters

- `FilePathName` (System.String): Path and file name of the project file containing the macro
- `ModuleName` (System.String): Name of the module in the macro
- `ProcedureName` (System.String): Name of the procedure in the module

## Return Value

True if macro runs successfully, false if not

## Remarks

See SOLIDWORKS Macros for details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Run Macro (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Run_Macro_VB.htm)

## See Also

- `ISldWorks.GetCurrentMacroPathFolder`
- `ISldWorks.GetCurrentMacroPathName`
- `ISldWorks.RecordLine`
- `ISldWorks.GetMacroMethods`
