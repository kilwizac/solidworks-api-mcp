---
type: method
interface: IModelDoc2
member: MoldDraftAnalysis
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.MoldDraftAnalysis

Performs a mold draft analysis.

## Signature

```csharp
void MoldDraftAnalysis(System.Double Angle, System.Int32 Options, System.Object Colors, System.Int32 Shows)
```

## Parameters

- `Angle` (System.Double): Reference draft angle
- `Options` (System.Int32): Analysis options as defined in swDraftAnalysisOptions_e
- `Colors` (System.Object): Array of 4 colors (positive draft, negative draft, no draft, straddled faces)
- `Shows` (System.Int32): Show each draft type as defined in swDraftAnalysisShow_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
