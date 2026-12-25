---
type: method
interface: IModeler
member: CopyWizardHole
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.CopyWizardHole

Copies hole data from the source hole to the destination hole.

## Signature

```csharp
System.Int32 CopyWizardHole(System.Object SourceHole, System.Object DestinationHole, System.Boolean RebuildOwner)
```

## Parameters

- `SourceHole` (System.Object): Source hole
- `DestinationHole` (System.Object): Destination hole
- `RebuildOwner` (System.Boolean): True rebuilds the model, false does not

## Return Value

0 if the call generated an error; 1 if the call did not generate an error

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.ICopyWizardHole`
- `IWizardHoleFeatureData2`
