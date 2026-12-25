---
type: method
interface: ISldWorks
member: RunMacro2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.RunMacro2

Runs a macro from a project file.

## Signature

```csharp
System.Boolean RunMacro2(System.String FilePathName, System.String ModuleName, System.String ProcedureName, System.Int32 Options, out System.Int32 Error)
```

## Parameters

- `FilePathName` (System.String): Path and filename of the project file containing the macro
- `ModuleName` (System.String): Name of the module in the macro
- `ProcedureName` (System.String): Name of the procedure in the module
- `Options` (System.Int32): Option as defined swRunMacroOption_e (supports VBA macros only)
- `Error` (System.Int32): Error as defined by swRunMacroError_e (supports VBA macros only)

## Return Value

True if macro runs, false if not

## Remarks

If you specify swRunMacroUnloadAfterRun for Options, then the macro is unloaded from the VBA IDE after running.

Use the path and filename of the compiled DLL for the FilePathName argument for a .NET macro. By default, the procedure is called Main in a C# macro. Because C# is case sensitive, you must specify Main for ProcedureName in this method.. See Running a C# DLL from VBA in the Example section.

Running a macro from an add-in application, standalone .exe, or VBA macro is supported. Running a .NET macro from a .NET macro is also supported, but only if both .NET macros were created using the same VSTA version.

See SOLIDWORKS Macros for details.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.RunMacro2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~RunMacro2.html)

## See Also

- `ISldWorks.GetCurrentMacroPathFolder`
- `ISldWorks.GetCurrentMacroPathName`
- `ISldWorks.GetMacroMethods`
- `ISldWorks.RunAttachedMacro`
- `ISldWorks.RecordLine`
- `ISldWorks.RecordLineCSharp`
- `ISldWorks.RecordLineVBnet`
