---
type: method
interface: IAssemblyDoc
member: AutoMateRepair
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [assemblies, core, ui]
---

# IAssemblyDoc.AutoMateRepair

Automatically repairs broken mates in this assembly.

## Signature

```csharp
System.Int32 AutoMateRepair(out System.Object ProcessedMates, out System.Object FailedMates)
```

## Parameters

- `ProcessedMates` (System.Object): Array of successfully repaired IMate2s
- `FailedMates` (System.Object): Array of failed IMate2s

## Return Value

Mate repair errors as defined by swAutoMateRepairErrors_e

## Remarks

Before calling this method you must:
- ensure that the entities needed to repair the broken mates are present in the assembly

- and -

- select the Mates folder in the FeatureManager design tree.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [Example on the help page of IAssemblyDoc.AutoMateRepair](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAssemblyDoc~AutoMateRepair.html)

## See Also

- `IAssemblyDoc.CreateMate`
