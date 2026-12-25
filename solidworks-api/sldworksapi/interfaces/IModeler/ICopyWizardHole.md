---
type: method
interface: IModeler
member: ICopyWizardHole
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# IModeler.ICopyWizardHole

Copies hole data from the source hole to the destination hole.

## Signature

```csharp
System.Int32 ICopyWizardHole(Feature SourceHole, Feature DestinationHole, System.Boolean RebuildOwner)
```

## Parameters

- `SourceHole` (Feature): Source hole
- `DestinationHole` (Feature): Destination hole
- `RebuildOwner` (System.Boolean): True rebuilds the model, false does not

## Return Value

0 if the call generated an error; 1 if the call did not generate an error

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModeler.CopyWizardHole`
- `IWizardHoleFeatureData2`
