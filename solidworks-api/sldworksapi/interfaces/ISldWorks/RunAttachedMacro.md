---
type: method
interface: ISldWorks
member: RunAttachedMacro
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.RunAttachedMacro

Runs the specified attached macro, module, and procedure.

## Signature

```csharp
System.Boolean RunAttachedMacro(System.String FileName, System.String ModuleName, System.String ProcedureName)
```

## Parameters

- `FileName` (System.String): Filename of macro to run (do not include a path)
- `ModuleName` (System.String): Module of specified macro to run
- `ProcedureName` (System.String): Procedure of specified macro to run

## Return Value

True if macro runs, false if not

## Remarks

An example of an attached macro is a macro that is attached to the active document's Design Binder.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.RunAttachedMacro](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~RunAttachedMacro.html)

## See Also

- `ISldWorks.RunMacro2`
