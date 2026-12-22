<!-- Every datepicker example, once each. The Examples page renders this file, and its
     examples are also shown, with more context, on the Overview, Getting started,
     Customize and Design pages. Add a new example here and to the page it belongs on. -->

## Basic

<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/basic.html -->
<auro-datepicker>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Property and attribute examples

### Dropdown placement

<p>Set where the calendar dropdown opens with the <code>placement</code>, <code>offset</code>, <code>noFlip</code>, and <code>shift</code> attributes.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/floater-config.html) -->
<!-- The below content is automatically added from ./../apiExamples/floater-config.html -->
<div style="width: 400px">
<auro-datepicker offset="20" placement="bottom-start" noFlip>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">bottom-start with 20px offset and noFlip</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<br/>
<auro-datepicker offset="20" placement="bottom-start">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">bottom-start with 20px offset and flip</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<br/>
<auro-datepicker offset="20" placement="right" noFlip>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">right with 20px offset and noFlip</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
</div>
<div style="width: 600px; padding-top: 1em;">
<p>Range with <code>placement="bottom-start"</code>, <code>offset="20"</code>, <code>noFlip</code>, and <code>shift</code></p>
<auro-datepicker range offset="20" placement="bottom-start" shift noFlip minDate="2025-07-08">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker range headline</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/floater-config.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/floater-config.html -->

<pre class="language-html"><code class="language-html">&lt;div style="width: 400px"&gt;
  &lt;auro-datepicker offset="20" placement="bottom-start" noFlip&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;bottom-start with 20px offset and noFlip&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;/auro-datepicker&gt;
  &lt;br/&gt;
  &lt;auro-datepicker offset="20" placement="bottom-start"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;bottom-start with 20px offset and flip&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;/auro-datepicker&gt;
  &lt;br/&gt;
  &lt;auro-datepicker offset="20" placement="right" noFlip&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;right with 20px offset and noFlip&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;/auro-datepicker&gt;
&lt;/div&gt;
&#10;&lt;div style="width: 600px; padding-top: 1em;"&gt;
  &lt;p&gt;Range with &lt;code&gt;placement="bottom-start"&lt;/code&gt;, &lt;code&gt;offset="20"&lt;/code&gt;, &lt;code&gt;noFlip&lt;/code&gt;, and &lt;code&gt;shift&lt;/code&gt;&lt;/p&gt;
  &lt;auro-datepicker range offset="20" placement="bottom-start" shift noFlip minDate="2025-07-08"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datepicker range headline&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
    &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
    &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
  &lt;/auro-datepicker&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Light vs. dark background

<p>The <code>appearance</code> attribute sets the datepicker's colors for light or dark backgrounds. Supported values are <code>default</code> and <code>inverse</code>. The default value is <code>default</code>.</p>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below content is automatically added from ./../apiExamples/appearance-inverse.html -->
<auro-datepicker appearance="inverse">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/appearance-inverse.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/appearance-inverse.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker appearance="inverse"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Localization

#### Calendar

##### Visible strings

<p>By default, the calendar weekday names rendered above the day grid and the month names rendered in the calendar header are derived from the active <code>locale</code> using the browser's <auro-hyperlink href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl" target="_blank">Intl</auro-hyperlink> API, so they update automatically when <code>locale</code> changes. Use the <code>monthNames</code> attribute to override the derived month names, for example to supply a translation the browser doesn't produce or to support a locale the browser doesn't recognize.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-calendar-strings-diff.html) -->
<!-- The below content is automatically added from ./../apiExamples/localization-calendar-strings-diff.html -->

<pre class="language-diff"><code class="language-diff">- &lt;auro-datepicker&gt;
+ &lt;auro-datepicker monthNames='["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"]'&gt;
    &lt;span slot="fromLabel"&gt;Salida&lt;/span&gt;
    &lt;span slot="helpText"&gt;Seleccione un rango de fechas&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;(opcional)&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Cerrar calendario&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Seleccione una fecha&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Salida&lt;/span&gt;
  &lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<p>The following live example sets the <code>monthNames</code> attribute on an <code>es-MX</code> datepicker:</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-calendar-strings.html) -->
<!-- The below content is automatically added from ./../apiExamples/localization-calendar-strings.html -->
<auro-datepicker
    range
    monthNames='["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"]'
    locale="es-MX"
    rangeLabelStart="fecha de salida"
    rangeLabelEnd="fecha de regreso"
    rangeLabelBeforeRange="antes de la salida"
    rangeLabelInRange="entre vuelos"
    rangeLabelAfterRange="después del regreso"
    rangeLabelEndPreview="previsualizando fecha de regreso"
    navLabelPrevMonth="Ir al mes anterior"
    navLabelNextMonth="Ir al mes siguiente"
    calendarGridLabel="Días del mes del calendario"
    id="localizationExample">
<span slot="ariaLabel.bib.close">Cerrar calendario</span>
<span slot="fromLabel">Salida</span>
<span slot="toLabel">Regreso</span>
<span slot="helpText">Seleccione un rango de fechas</span>
<span slot="optionalFromLabel">(opcional)</span>
<span slot="optionalToLabel">(opcional)</span>
<span slot="bib.fullscreen.headline">Seleccione fechas</span>
<span slot="bib.fullscreen.fromLabel">Salida</span>
<span slot="bib.fullscreen.toLabel">Regreso</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/localization-calendar-strings.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/localization-calendar-strings.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker
  range
  monthNames='["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"]'
  locale="es-MX"
  rangeLabelStart="fecha de salida"
  rangeLabelEnd="fecha de regreso"
  rangeLabelBeforeRange="antes de la salida"
  rangeLabelInRange="entre vuelos"
  rangeLabelAfterRange="después del regreso"
  rangeLabelEndPreview="previsualizando fecha de regreso"
  navLabelPrevMonth="Ir al mes anterior"
  navLabelNextMonth="Ir al mes siguiente"
  calendarGridLabel="Días del mes del calendario"
  id="localizationExample"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Cerrar calendario&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Salida&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Regreso&lt;/span&gt;
  &lt;span slot="helpText"&gt;Seleccione un rango de fechas&lt;/span&gt;
  &lt;span slot="optionalFromLabel"&gt;(opcional)&lt;/span&gt;
  &lt;span slot="optionalToLabel"&gt;(opcional)&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Seleccione fechas&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Salida&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Regreso&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

#### Date formatting

<p>The <code>locale</code> attribute drives the date format used by the input and the calendar. Setting <code>locale</code> automatically selects the regional format (for example <code>en-US</code> → <code>mm/dd/yyyy</code>, <code>de-DE</code> → <code>dd.mm.yyyy</code>, <code>ja-JP</code> → <code>yyyy/mm/dd</code>), derived from the browser's <code>Intl</code> API, so you don't need to set <code>format</code> yourself.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale.html) -->
<!-- The below content is automatically added from ./../apiExamples/localization-locale.html -->

<pre class="language-diff"><code class="language-diff">- &lt;auro-datepicker&gt;
+ &lt;auro-datepicker locale="de-DE"&gt;
    &lt;span slot="fromLabel"&gt;Deutsches Datum&lt;/span&gt;
    &lt;span slot="helpText"&gt;Hilfetext&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Kalender schließen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datum auswählen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Deutsches Datum&lt;/span&gt;
  &lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<p>If no <code>locale</code> attribute is present, the component walks up the DOM looking for the nearest ancestor with a <code>data-locale</code> attribute; if none is found, it defaults to <code>en-US</code>.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale-inherited.html) -->
<!-- The below content is automatically added from ./../apiExamples/localization-locale-inherited.html -->

<pre class="language-diff"><code class="language-diff">+ &lt;div data-locale="ja-JP"&gt;
    &lt;auro-datepicker&gt;
      &lt;span slot="fromLabel"&gt;継承された ja-JP 日付形式&lt;/span&gt;
      &lt;span slot="helpText"&gt;ヘルプテキスト&lt;/span&gt;
      &lt;span slot="optionalFromLabel"&gt;（任意）&lt;/span&gt;
      &lt;span slot="ariaLabel.bib.close"&gt;カレンダーを閉じる&lt;/span&gt;
      &lt;span slot="bib.fullscreen.headline"&gt;日付を選択&lt;/span&gt;
      &lt;span slot="bib.fullscreen.fromLabel"&gt;出発日&lt;/span&gt;
    &lt;/auro-datepicker&gt;
+ &lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<p>If <code>format</code> is set alongside <code>locale</code>, <code>format</code> wins. When <code>locale</code> changes later, <code>format</code> changes with it only if it still matches the previous locale's format.</p>
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/localization-locale-formatted.html) -->
<!-- The below content is automatically added from ./../apiExamples/localization-locale-formatted.html -->

<pre class="language-diff"><code class="language-diff">  &lt;auro-datepicker
+   locale="de-DE"
+   format="mm/dd/yyyy"&gt;
    &lt;span slot="fromLabel"&gt;Deutsches Datum mit mm/dd/yyyy-Format&lt;/span&gt;
    &lt;span slot="helpText"&gt;Hilfetext&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Kalender schließen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datum auswählen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Deutsches Datum&lt;/span&gt;
  &lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<p>The following live example shows several locale configurations in action:</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/locale.html) -->
<!-- The below content is automatically added from ./../apiExamples/locale.html -->
<div data-locale="de-DE">
<p class="body-sm"><strong>de-DE</strong></p>
<auro-datepicker
      locale="de-DE"
      range
      rangeLabelStart="Startdatum"
      rangeLabelEnd="Enddatum"
      rangeLabelBeforeRange="vor dem Zeitraum"
      rangeLabelInRange="im Zeitraum"
      rangeLabelAfterRange="nach dem Zeitraum"
      rangeLabelEndPreview="Vorschau Enddatum"
      navLabelPrevMonth="Vorheriger Monat"
      navLabelNextMonth="Nächster Monat"
      calendarGridLabel="Kalendertage des Monats">
<span slot="ariaLabel.bib.close">Kalender schließen</span>
<span slot="fromLabel">Abreisedatum</span>
<span slot="toLabel">Rückkehrdatum</span>
<span slot="helpText">Hilfetext</span>
<span slot="optionalFromLabel">(freiwillig)</span>
<span slot="optionalToLabel">(freiwillig)</span>
<span slot="bib.fullscreen.headline">Datum auswählen</span>
<span slot="bib.fullscreen.fromLabel">Abreisedatum</span>
<span slot="bib.fullscreen.toLabel">Rückkehrdatum</span>
</auro-datepicker>
<p class="body-sm"><strong>zh-CN</strong></p>
<auro-datepicker
      locale="zh-CN"
      range
      rangeLabelStart="开始日期"
      rangeLabelEnd="结束日期"
      rangeLabelBeforeRange="在此期间之前"
      rangeLabelInRange="在此期间内"
      rangeLabelAfterRange="在此期间之后"
      rangeLabelEndPreview="预览结束日期"
      navLabelPrevMonth="上个月"
      navLabelNextMonth="下个月"
      calendarGridLabel="本月的日历天数">
<span slot="ariaLabel.bib.close">关闭日历</span>
<span slot="fromLabel">出发日期</span>
<span slot="toLabel">返回日期</span>
<span slot="helpText">帮助文本</span>
<span slot="optionalFromLabel">（可选）</span>
<span slot="optionalToLabel">（可选）</span>
<span slot="bib.fullscreen.headline">选择日期</span>
<span slot="bib.fullscreen.fromLabel">出发日期</span>
<span slot="bib.fullscreen.toLabel">返回日期</span>
</auro-datepicker>
<p class="body-sm"><strong>Inherited de-DE (via <code>data-locale</code>)</strong></p>
<auro-datepicker
      range
      rangeLabelStart="Startdatum"
      rangeLabelEnd="Enddatum"
      rangeLabelBeforeRange="vor dem Zeitraum"
      rangeLabelInRange="im Zeitraum"
      rangeLabelAfterRange="nach dem Zeitraum"
      rangeLabelEndPreview="Vorschau Enddatum"
      navLabelPrevMonth="Vorheriger Monat"
      navLabelNextMonth="Nächster Monat"
      calendarGridLabel="Kalendertage des Monats">
<span slot="ariaLabel.bib.close">Kalender schließen</span>
<span slot="fromLabel">Abreisedatum (geerbt aus <code>data-locale="de-DE"</code>)</span>
<span slot="toLabel">Rückkehrdatum</span>
<span slot="helpText">Hilfetext</span>
<span slot="optionalFromLabel">(freiwillig)</span>
<span slot="optionalToLabel">(freiwillig)</span>
<span slot="bib.fullscreen.headline">Datum auswählen</span>
<span slot="bib.fullscreen.fromLabel">Abreisedatum</span>
<span slot="bib.fullscreen.toLabel">Rückkehrdatum</span>
</auro-datepicker>
<p class="body-sm"><strong>ja-JP with explicit <code>format="mm/dd/yyyy"</code></strong></p>
<auro-datepicker
      locale="ja-JP"
      format="mm/dd/yyyy"
      range
      rangeLabelStart="開始日"
      rangeLabelEnd="終了日"
      rangeLabelBeforeRange="この期間の前"
      rangeLabelInRange="この期間内"
      rangeLabelAfterRange="この期間の後"
      rangeLabelEndPreview="終了日プレビュー"
      navLabelPrevMonth="前の月"
      navLabelNextMonth="次の月"
      calendarGridLabel="カレンダーの日付">
<span slot="ariaLabel.bib.close">カレンダーを閉じる</span>
<span slot="fromLabel">出発日</span>
<span slot="toLabel">帰国日</span>
<span slot="helpText">ヘルプテキスト</span>
<span slot="optionalFromLabel">（任意）</span>
<span slot="optionalToLabel">（任意）</span>
<span slot="bib.fullscreen.headline">日付を選択</span>
<span slot="bib.fullscreen.fromLabel">出発日</span>
<span slot="bib.fullscreen.toLabel">帰国日</span>
</auro-datepicker>
</div>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/locale.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/locale.html -->

<pre class="language-html"><code class="language-html">&lt;div data-locale="de-DE"&gt;
  &lt;p class="body-sm"&gt;&lt;strong&gt;de-DE&lt;/strong&gt;&lt;/p&gt;
  &lt;auro-datepicker
    locale="de-DE"
    range
    rangeLabelStart="Startdatum"
    rangeLabelEnd="Enddatum"
    rangeLabelBeforeRange="vor dem Zeitraum"
    rangeLabelInRange="im Zeitraum"
    rangeLabelAfterRange="nach dem Zeitraum"
    rangeLabelEndPreview="Vorschau Enddatum"
    navLabelPrevMonth="Vorheriger Monat"
    navLabelNextMonth="Nächster Monat"
    calendarGridLabel="Kalendertage des Monats"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Kalender schließen&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;Abreisedatum&lt;/span&gt;
    &lt;span slot="toLabel"&gt;Rückkehrdatum&lt;/span&gt;
    &lt;span slot="helpText"&gt;Hilfetext&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="optionalToLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datum auswählen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Abreisedatum&lt;/span&gt;
    &lt;span slot="bib.fullscreen.toLabel"&gt;Rückkehrdatum&lt;/span&gt;
  &lt;/auro-datepicker&gt;
  &lt;p class="body-sm"&gt;&lt;strong&gt;zh-CN&lt;/strong&gt;&lt;/p&gt;
  &lt;auro-datepicker
    locale="zh-CN"
    range
    rangeLabelStart="开始日期"
    rangeLabelEnd="结束日期"
    rangeLabelBeforeRange="在此期间之前"
    rangeLabelInRange="在此期间内"
    rangeLabelAfterRange="在此期间之后"
    rangeLabelEndPreview="预览结束日期"
    navLabelPrevMonth="上个月"
    navLabelNextMonth="下个月"
    calendarGridLabel="本月的日历天数"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;关闭日历&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;出发日期&lt;/span&gt;
    &lt;span slot="toLabel"&gt;返回日期&lt;/span&gt;
    &lt;span slot="helpText"&gt;帮助文本&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;（可选）&lt;/span&gt;
    &lt;span slot="optionalToLabel"&gt;（可选）&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;选择日期&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;出发日期&lt;/span&gt;
    &lt;span slot="bib.fullscreen.toLabel"&gt;返回日期&lt;/span&gt;
  &lt;/auro-datepicker&gt;
  &lt;p class="body-sm"&gt;&lt;strong&gt;Inherited de-DE (via &lt;code&gt;data-locale&lt;/code&gt;)&lt;/strong&gt;&lt;/p&gt;
  &lt;auro-datepicker
    range
    rangeLabelStart="Startdatum"
    rangeLabelEnd="Enddatum"
    rangeLabelBeforeRange="vor dem Zeitraum"
    rangeLabelInRange="im Zeitraum"
    rangeLabelAfterRange="nach dem Zeitraum"
    rangeLabelEndPreview="Vorschau Enddatum"
    navLabelPrevMonth="Vorheriger Monat"
    navLabelNextMonth="Nächster Monat"
    calendarGridLabel="Kalendertage des Monats"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;Kalender schließen&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;Abreisedatum (geerbt aus &lt;code&gt;data-locale="de-DE"&lt;/code&gt;)&lt;/span&gt;
    &lt;span slot="toLabel"&gt;Rückkehrdatum&lt;/span&gt;
    &lt;span slot="helpText"&gt;Hilfetext&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="optionalToLabel"&gt;(freiwillig)&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;Datum auswählen&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;Abreisedatum&lt;/span&gt;
    &lt;span slot="bib.fullscreen.toLabel"&gt;Rückkehrdatum&lt;/span&gt;
  &lt;/auro-datepicker&gt;
  &lt;p class="body-sm"&gt;&lt;strong&gt;ja-JP with explicit &lt;code&gt;format="mm/dd/yyyy"&lt;/code&gt;&lt;/strong&gt;&lt;/p&gt;
  &lt;auro-datepicker
    locale="ja-JP"
    format="mm/dd/yyyy"
    range
    rangeLabelStart="開始日"
    rangeLabelEnd="終了日"
    rangeLabelBeforeRange="この期間の前"
    rangeLabelInRange="この期間内"
    rangeLabelAfterRange="この期間の後"
    rangeLabelEndPreview="終了日プレビュー"
    navLabelPrevMonth="前の月"
    navLabelNextMonth="次の月"
    calendarGridLabel="カレンダーの日付"&gt;
    &lt;span slot="ariaLabel.bib.close"&gt;カレンダーを閉じる&lt;/span&gt;
    &lt;span slot="fromLabel"&gt;出発日&lt;/span&gt;
    &lt;span slot="toLabel"&gt;帰国日&lt;/span&gt;
    &lt;span slot="helpText"&gt;ヘルプテキスト&lt;/span&gt;
    &lt;span slot="optionalFromLabel"&gt;（任意）&lt;/span&gt;
    &lt;span slot="optionalToLabel"&gt;（任意）&lt;/span&gt;
    &lt;span slot="bib.fullscreen.headline"&gt;日付を選択&lt;/span&gt;
    &lt;span slot="bib.fullscreen.fromLabel"&gt;出発日&lt;/span&gt;
    &lt;span slot="bib.fullscreen.toLabel"&gt;帰国日&lt;/span&gt;
  &lt;/auro-datepicker&gt;
&lt;/div&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Calendar focus date

<p>Use the <code>calendarFocusDate</code> attribute to control which month the calendar first renders. When set alongside <code>value</code> and <code>valueEnd</code>, <code>calendarFocusDate</code> takes precedence for the visible month.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/calendar-focus-date.html) -->
<!-- The below content is automatically added from ./../apiExamples/calendar-focus-date.html -->
<auro-datepicker range value="2026-06-15" valueEnd="2026-06-22" calendarFocusDate="2026-12-01">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">calendarFocusDate example</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/calendar-focus-date.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/calendar-focus-date.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker range value="2026-06-15" valueEnd="2026-06-22" calendarFocusDate="2026-12-01"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;calendarFocusDate example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Custom validation

<p>Use the <code>setCustomValidity</code> attributes, such as <code>setCustomValidityValueMissing</code>, to replace the built-in error messages with specific feedback.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/validity.html) -->
<!-- The below content is automatically added from ./../apiExamples/validity.html -->
<auro-datepicker required setCustomValidityValueMissing="Please select a departure date.">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Custom validation example</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/validity.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/validity.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker required setCustomValidityValueMissing="Please select a departure date."&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Custom validation example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Disable component

<p>Use the <code>disabled</code> attribute to turn the datepicker off, so people can't type a date or open the calendar.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/disabled.html) -->
<!-- The below content is automatically added from ./../apiExamples/disabled.html -->
<auro-datepicker disabled>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Choose a date</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/disabled.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/disabled.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker disabled&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Force error state

<p>Use the <code>error</code> attribute to force the component into an error state with a custom message.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/error.html) -->
<!-- The below content is automatically added from ./../apiExamples/error.html -->
<auro-button id="undefinedValueExampleBtnAddError">Set error</auro-button>
<auro-button id="undefinedValueExampleBtnRemoveError">Remove error</auro-button>
<br />
<auro-datepicker error="Custom error message" id="errorExample">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Error example</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/error.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/error.html -->

<pre class="language-html"><code class="language-html">&lt;auro-button id="undefinedValueExampleBtnAddError"&gt;Set error&lt;/auro-button&gt;
&lt;auro-button id="undefinedValueExampleBtnRemoveError"&gt;Remove error&lt;/auro-button&gt;
&lt;br /&gt;
&lt;auro-datepicker error="Custom error message" id="errorExample"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Error example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Input mode

<p>Use the <code>inputmode</code> attribute to choose which on-screen keyboard phones and tablets show, such as <code>numeric</code> for a number pad.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/inputmode.html) -->
<!-- The below content is automatically added from ./../apiExamples/inputmode.html -->
<auro-datepicker inputmode="numeric">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/inputmode.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/inputmode.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker inputmode="numeric"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Min/max date

<p>Use the <code>minDate</code> and <code>maxDate</code> attributes to constrain the selectable date range.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/min-date.html) -->
<!-- The below content is automatically added from ./../apiExamples/min-date.html -->
<auro-datepicker minDate="2028-03-25" setCustomValidityRangeUnderflow="Selected date is earlier than the minimum date.">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">minDate example</span>
<span slot="fromLabel">Choose a date on or after 03/25/2028</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/min-date.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/min-date.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker minDate="2028-03-25" setCustomValidityRangeUnderflow="Selected date is earlier than the minimum date."&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;minDate example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date on or after 03/25/2028&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/max-date.html) -->
<!-- The below content is automatically added from ./../apiExamples/max-date.html -->
<auro-datepicker maxDate="2023-03-25" setCustomValidityRangeOverflow="Selected date is later than maximum date.">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">maxDate example</span>
<span slot="fromLabel">Choose a date on or before 03/25/2023</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/max-date.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/max-date.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker maxDate="2023-03-25" setCustomValidityRangeOverflow="Selected date is later than maximum date."&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;maxDate example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date on or before 03/25/2023&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### No validation

<p>Use the <code>noValidate</code> attribute to turn off the automatic validation that runs when focus leaves the datepicker.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/no-validate.html) -->
<!-- The below content is automatically added from ./../apiExamples/no-validate.html -->
<auro-datepicker required noValidate>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">noValidate example</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/no-validate.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/no-validate.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker required noValidate&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;noValidate example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Require selection

<p>Use the <code>required</code> attribute to make a date required. When a required datepicker is left empty, validation fails with <code>valueMissing</code>.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/required.html) -->
<!-- The below content is automatically added from ./../apiExamples/required.html -->
<auro-datepicker required>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Required example</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<br />
<auro-datepicker required range>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Required example</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/required.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/required.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker required&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Required example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;
&lt;br /&gt;
&lt;auro-datepicker required range&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Required example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Shape, size, and layout support

#### Snowflake layout

<p>The <code>snowflake</code> layout is a one-off layout that doesn't follow the usual pattern. Use it only as shown in the following example.</p>
<p>Use the <code>snowflake</code> layout only on dark backgrounds, with <code>appearance="inverse"</code>.</p>
<div class="exampleWrapper--ondark">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below content is automatically added from ./../apiExamples/snowflake/basic.html -->
<auro-datepicker layout="snowflake" shape="snowflake" appearance="inverse" placeholder="MM/DD/YYYY">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="label">Date</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/snowflake/basic.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/snowflake/basic.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker layout="snowflake" shape="snowflake" appearance="inverse" placeholder="MM/DD/YYYY"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="label"&gt;Date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Method examples

### reset()

<p>Clears the chosen dates and the validation state.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/reset-state.html) -->
<!-- The below content is automatically added from ./../apiExamples/reset-state.html -->
<auro-button id="resetStateBtn">Reset</auro-button>
<br />
<auro-datepicker id="resetStateExample" range minDate="2025-06-30" calendarStartDate="2025-06-30" calendarFocusDate="2025-06-30" value="2025-02-14" valueEnd="2025-04-05" setCustomValidityRangeUnderflow="The date you entered is too early.">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Reset example</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/reset-state.html -->

<pre class="language-html"><code class="language-html">&lt;auro-button id="resetStateBtn"&gt;Reset&lt;/auro-button&gt;
&lt;br /&gt;
&lt;auro-datepicker id="resetStateExample" range minDate="2025-06-30" calendarStartDate="2025-06-30" calendarFocusDate="2025-06-30" value="2025-02-14" valueEnd="2025-04-05" setCustomValidityRangeUnderflow="The date you entered is too early."&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Reset example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reset-state.js) -->
<!-- The below code snippet is automatically added from ./../apiExamples/reset-state.js -->

<pre class="language-js"><code class="language-js">export function resetStateExample() {
  const elem = document.querySelector('#resetStateExample');
&#10;  document.querySelector('#resetStateBtn').addEventListener('click', () =&gt; {
    elem.reset();
  });
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## CSS shadow part examples

<p>Use the <code>::part()</code> pseudo-element to style elements inside the component's shadow DOM, as in this example.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/css-parts.html) -->
<!-- The below content is automatically added from ./../apiExamples/css-parts.html -->
<style>
    auro-datepicker.css-parts-demo::part(trigger) {
      border-color: orange;
    }
    auro-datepicker.css-parts-demo::part(helpText) {
      color: green;
    }
    auro-datepicker.css-parts-demo::part(calendarWrapper) {
      max-height: 400px;
    }
</style>
<auro-datepicker class="css-parts-demo">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="fromLabel">CSS parts example</span>
<span slot="helpText">This datepicker has custom styles applied via CSS shadow parts.</span>
<span slot="bib.fullscreen.headline">Select date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/css-parts.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/css-parts.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  auro-datepicker.css-parts-demo::part(trigger) {
    border-color: orange;
  }
  auro-datepicker.css-parts-demo::part(helpText) {
    color: green;
  }
  auro-datepicker.css-parts-demo::part(calendarWrapper) {
    max-height: 400px;
  }
&lt;/style&gt;
&lt;auro-datepicker class="css-parts-demo"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;CSS parts example&lt;/span&gt;
  &lt;span slot="helpText"&gt;This datepicker has custom styles applied via CSS shadow parts.&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Select date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Common usage patterns

### Select a date range

<p>When the <code>range</code> attribute is set, the datepicker renders two inputs: one for the start date and one for the end date.</p>
<ol>
<li>Select a start date: the start date is set, and the calendar stays open for the end date.</li>
<li>Select an end date: the end date is set, and the date range is highlighted in the calendar.</li>
</ol>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/range.html) -->
<!-- The below content is automatically added from ./../apiExamples/range.html -->
<auro-datepicker range>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker range headline</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/range.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/range.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker range&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker range headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Preset a value

<p>Use the <code>value</code> attribute to set an initial date. For range datepickers, use both <code>value</code> and <code>valueEnd</code> to preset the full range.</p>
<p>To change the dates at any time, set the <code>value</code> and <code>valueEnd</code> properties in JavaScript.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/preset-value.html) -->
<!-- The below content is automatically added from ./../apiExamples/preset-value.html -->
<auro-datepicker value="2026-06-15">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Preset date</span>
<span slot="fromLabel">Departure</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/preset-value.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/preset-value.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker value="2026-06-15"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Preset date&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/preset-value-range.html) -->
<!-- The below content is automatically added from ./../apiExamples/preset-value-range.html -->
<auro-datepicker range value="2026-06-15" valueEnd="2026-06-22">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Preset range</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/preset-value-range.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/preset-value-range.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker range value="2026-06-15" valueEnd="2026-06-22"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Preset range&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Popover slot

<p>Use the <code>popover_YYYY_MM_DD</code> slot to display additional information when the user hovers over a calendar cell or moves to it with the keyboard. This is useful for showing pricing, availability, or other contextual details for specific dates.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/popover-slot.html) -->
<!-- The below content is automatically added from ./../apiExamples/popover-slot.html -->
<auro-datepicker centralDate="2023-12-03" calendarStartDate="2023-12-01" calendarEndDate="2023-12-31" minDate="2023-12-02" maxDate="2023-12-09">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Popover slot example</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
<span slot="popover_2023_12_03">Tickets for this day are sold out</span>
<span slot="date_2023_12_03">$560</span>
<span slot="popover_2023_12_04">34 seats available</span>
<span slot="date_2023_12_04">$245</span>
<span slot="popover_2023_12_05">18 seats available</span>
<span slot="date_2023_12_05">$312</span>
<span slot="popover_2023_12_06">Tickets for this day are sold out</span>
<span slot="date_2023_12_06">$489</span>
<span slot="popover_2023_12_07">52 seats available</span>
<span slot="date_2023_12_07">$198</span>
<span slot="popover_2023_12_08">7 seats available</span>
<span slot="date_2023_12_08">$375</span>
<span slot="popover_2023_12_09">41 seats available</span>
<span slot="date_2023_12_09">$220</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/popover-slot.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/popover-slot.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker centralDate="2023-12-03" calendarStartDate="2023-12-01" calendarEndDate="2023-12-31" minDate="2023-12-02" maxDate="2023-12-09"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Popover slot example&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="popover_2023_12_03"&gt;Tickets for this day are sold out&lt;/span&gt;
  &lt;span slot="date_2023_12_03"&gt;$560&lt;/span&gt;
  &lt;span slot="popover_2023_12_04"&gt;34 seats available&lt;/span&gt;
  &lt;span slot="date_2023_12_04"&gt;$245&lt;/span&gt;
  &lt;span slot="popover_2023_12_05"&gt;18 seats available&lt;/span&gt;
  &lt;span slot="date_2023_12_05"&gt;$312&lt;/span&gt;
  &lt;span slot="popover_2023_12_06"&gt;Tickets for this day are sold out&lt;/span&gt;
  &lt;span slot="date_2023_12_06"&gt;$489&lt;/span&gt;
  &lt;span slot="popover_2023_12_07"&gt;52 seats available&lt;/span&gt;
  &lt;span slot="date_2023_12_07"&gt;$198&lt;/span&gt;
  &lt;span slot="popover_2023_12_08"&gt;7 seats available&lt;/span&gt;
  &lt;span slot="date_2023_12_08"&gt;$375&lt;/span&gt;
  &lt;span slot="popover_2023_12_09"&gt;41 seats available&lt;/span&gt;
  &lt;span slot="date_2023_12_09"&gt;$220&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Blackout dates with custom label

<p>Use the <code>blackoutLabel</code> attribute to customize the screen reader announcement for blackout (disabled but in-range) dates. The default label is <code>unavailable</code>. This is useful when you want to provide more context about why a date can't be selected, such as <code>sold out</code>.</p>
<p>When a user types a blackout date into the input, the datepicker validates the entry and displays a <code>customError</code> message. The default message is <code>Selected date is unavailable</code>. Use the <code>setCustomValidityCustomError</code> attribute to provide a custom error message, for example <code>setCustomValidityCustomError="That date is sold out"</code>.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/blackout-label.html) -->
<!-- The below content is automatically added from ./../apiExamples/blackout-label.html -->
<auro-datepicker id="blackoutLabelExample" range blackoutLabel="sold out">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Choose a date</span>
<span slot="fromLabel">Choose a start date</span>
<span slot="toLabel">Choose an end date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
<span slot="bib.fullscreen.toLabel">Choose an end date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/blackout-label.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/blackout-label.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker id="blackoutLabelExample" range blackoutLabel="sold out"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a start date&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Choose an end date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Choose an end date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Reference dates

<p>Use the <code>referenceDates</code> attribute to highlight specific dates on the calendar. Reference dates are displayed with a distinct visual treatment to draw attention to dates of interest, such as the cheapest travel dates or dates with special availability.</p>
<p class="note"><strong>Note:</strong> Add popover slot content for each reference date to explain why it's marked.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/reference-dates.html) -->
<!-- The below content is automatically added from ./../apiExamples/reference-dates.html -->
<auro-datepicker referenceDates='["2025-10-05", "2025-10-15", "2025-10-20", "2025-10-22"]' minDate="2025-10-12" range>
<span slot="toLabel">Choose an end date</span>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
<span slot="bib.fullscreen.toLabel">Choose an end date</span>
<span slot="popover_2025_10_05">Explanation for why this is a reference date.</span>
<span slot="popover_2025_10_15">Explanation for why this is a reference date.</span>
<span slot="popover_2025_10_20">Explanation for why this is a reference date.</span>
<span slot="popover_2025_10_22">Explanation for why this is a reference date.</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/reference-dates.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/reference-dates.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker referenceDates='["2025-10-05", "2025-10-15", "2025-10-20", "2025-10-22"]' minDate="2025-10-12" range&gt;
  &lt;span slot="toLabel"&gt;Choose an end date&lt;/span&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Choose an end date&lt;/span&gt;
  &lt;span slot="popover_2025_10_05"&gt;Explanation for why this is a reference date.&lt;/span&gt;
  &lt;span slot="popover_2025_10_15"&gt;Explanation for why this is a reference date.&lt;/span&gt;
  &lt;span slot="popover_2025_10_20"&gt;Explanation for why this is a reference date.&lt;/span&gt;
  &lt;span slot="popover_2025_10_22"&gt;Explanation for why this is a reference date.&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

### Viewport size

<p>The datepicker automatically adapts its presentation based on viewport size. On larger screens, the calendar opens in a floating popover anchored to the trigger. On smaller screens, the calendar opens in a fullscreen dialog.</p>
<p>The breakpoint at which the fullscreen behavior activates is controlled by the <code>fullscreenBreakpoint</code> attribute. The default value is <code>sm</code>. Supported values are <code>xs</code>, <code>sm</code>, <code>md</code>, <code>lg</code>, <code>xl</code>, and <code>disabled</code>.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below content is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->
<auro-datepicker fullscreenBreakpoint="lg">
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="bib.fullscreen.headline">Datepicker headline</span>
<span slot="fromLabel">Choose a date</span>
<span slot="bib.fullscreen.fromLabel">Choose a date</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/fullscreen-breakpoint.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/fullscreen-breakpoint.html -->

<pre class="language-html"><code class="language-html">&lt;auro-datepicker fullscreenBreakpoint="lg"&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Datepicker headline&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Choose a date&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Choose a date&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>

## Restyle with CSS custom properties

Restyle the component by changing the values of the following tokens.

<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../../datepicker/src/styles/tokens.scss) -->
<!-- The below code snippet is automatically added from ./../../datepicker/src/styles/tokens.scss -->

<pre class="language-scss"><code class="language-scss">/* stylelint-disable color-function-notation */
&#10;@use "@aurodesignsystem/design-tokens/dist/themes/alaska/SCSSVariables--alaska" as v;
&#10;:host(:not([ondark])),
:host(:not([appearance="inverse"])) {
  // datepicker
  --ds-auro-datepicker-range-input-divider-color: var(--ds-basic-color-border-bold, #{v.$ds-basic-color-border-bold});
  --ds-auro-datepicker-error-icon-color: var(--ds-basic-color-status-error, #{v.$ds-basic-color-status-error});
  --ds-auro-datepicker-label-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-datepicker-outline-color: transparent;
&#10;  // calendar
  --ds-auro-calendar-mobile-header-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-calendar-mobile-header-divider-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-calendar-mobile-header-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-calendar-nav-btn-border-color: transparent;
  --ds-auro-calendar-nav-btn-chevron-color: var(--ds-basic-color-brand-primary, #{v.$ds-basic-color-brand-primary});
  --ds-auro-calendar-nav-btn-container-color: transparent;
  --ds-auro-calendar-month-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-calendar-month-divider-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-calendar-month-header-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-calendar-cell-border-color: transparent;
  --ds-auro-calendar-cell-container-color: transparent;
  --ds-auro-calendar-cell-in-range-color: var(--ds-advanced-color-shared-background-muted, #{v.$ds-advanced-color-shared-background-muted});
  --ds-auro-calendar-cell-price-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-calendar-cell-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
}
&#10;:host([ondark]),
:host([appearance="inverse"]) {
  // datepicker
  --ds-auro-datepicker-range-input-divider-color: var(--ds-basic-color-texticon-inverse-muted, #{v.$ds-basic-color-texticon-inverse-muted});
  --ds-auro-datepicker-error-icon-color: var(--ds-advanced-color-state-error-inverse, #{v.$ds-advanced-color-state-error-inverse});
  --ds-auro-datepicker-label-text-color: var(--ds-basic-color-texticon-inverse-muted, #{v.$ds-basic-color-texticon-inverse-muted});
  --ds-auro-datepicker-outline-color: transparent;
&#10;  // calendar
  --ds-auro-calendar-mobile-header-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-calendar-mobile-header-divider-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-calendar-mobile-header-text-color: var(--ds-basic-color-texticon-muted, #{v.$ds-basic-color-texticon-muted});
  --ds-auro-calendar-nav-btn-border-color: transparent;
  --ds-auro-calendar-nav-btn-chevron-color: var(--ds-basic-color-brand-primary, #{v.$ds-basic-color-brand-primary});
  --ds-auro-calendar-nav-btn-container-color: transparent;
  --ds-auro-calendar-month-container-color: var(--ds-basic-color-surface-default, #{v.$ds-basic-color-surface-default});
  --ds-auro-calendar-month-divider-color: var(--ds-basic-color-border-divider, #{v.$ds-basic-color-border-divider});
  --ds-auro-calendar-month-header-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-calendar-cell-border-color: transparent;
  --ds-auro-calendar-cell-container-color: transparent;
  --ds-auro-calendar-cell-in-range-color: var(--ds-advanced-color-shared-background-muted, #{v.$ds-advanced-color-shared-background-muted});
  --ds-auro-calendar-cell-price-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
  --ds-auro-calendar-cell-text-color: var(--ds-basic-color-texticon-default, #{v.$ds-basic-color-texticon-default});
}</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->

#### Example

<p>The following example overrides a selection of datepicker, dropdown, input, and calendar tokens.</p>
<div class="exampleWrapper">
<!-- AURO-GENERATED-CONTENT:START (FILE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below content is automatically added from ./../apiExamples/custom-tokens.html -->
<style>
    auro-datepicker.token-demo {
      /* Datepicker tokens */
      --ds-auro-datepicker-range-input-divider-color: mediumpurple;
      --ds-auro-datepicker-label-text-color: darkslateblue;
      --ds-auro-datepicker-outline-color: transparent;
      /* Dropdown tokens */
      --ds-auro-dropdown-trigger-border-color: mediumpurple;
      --ds-auro-dropdown-trigger-background-color: lavender;
      --ds-auro-dropdown-trigger-hover-background-color: lavender;
      --ds-auro-dropdown-trigger-container-color: lavender;
      --ds-auro-dropdown-trigger-text-color: darkslateblue;
      --ds-auro-dropdown-trigger-outline-color: transparent;
      --ds-auro-dropdownbib-boxshadow-color: rgba(100, 100, 200, 0.3);
      --ds-auro-dropdownbib-background-color: ghostwhite;
      --ds-auro-dropdownbib-container-color: ghostwhite;
      --ds-auro-dropdownbib-text-color: darkslateblue;
      /* Input tokens */
      --ds-auro-input-border-color: mediumpurple;
      --ds-auro-input-container-color: lavender;
      --ds-auro-input-caret-color: mediumpurple;
      --ds-auro-input-label-text-color: darkslateblue;
      --ds-auro-input-placeholder-text-color: slategray;
      --ds-auro-input-text-color: darkslateblue;
      /* Calendar tokens */
      --ds-auro-calendar-nav-btn-chevron-color: mediumpurple;
      --ds-auro-calendar-month-header-color: darkslateblue;
      --ds-auro-calendar-month-container-color: ghostwhite;
      --ds-auro-calendar-month-divider-color: mediumpurple;
      --ds-auro-calendar-cell-text-color: darkslateblue;
      --ds-auro-calendar-cell-in-range-color: lavender;
      --ds-auro-calendar-cell-border-color: transparent;
      --ds-auro-calendar-cell-container-color: transparent;
    }
</style>
<auro-datepicker class="token-demo" range>
<span slot="ariaLabel.bib.close">Close calendar</span>
<span slot="fromLabel">Departure</span>
<span slot="toLabel">Return</span>
<span slot="bib.fullscreen.headline">Select dates</span>
<span slot="bib.fullscreen.fromLabel">Departure</span>
<span slot="bib.fullscreen.toLabel">Return</span>
</auro-datepicker>
<!-- AURO-GENERATED-CONTENT:END -->
</div>
<auro-accordion alignRight>
<span slot="trigger">See code</span>
<!-- AURO-GENERATED-CONTENT:START (CODE:src=./../apiExamples/custom-tokens.html) -->
<!-- The below code snippet is automatically added from ./../apiExamples/custom-tokens.html -->

<pre class="language-html"><code class="language-html">&lt;style&gt;
  auro-datepicker.token-demo {
    /* Datepicker tokens */
    --ds-auro-datepicker-range-input-divider-color: mediumpurple;
    --ds-auro-datepicker-label-text-color: darkslateblue;
    --ds-auro-datepicker-outline-color: transparent;
    /* Dropdown tokens */
    --ds-auro-dropdown-trigger-border-color: mediumpurple;
    --ds-auro-dropdown-trigger-background-color: lavender;
    --ds-auro-dropdown-trigger-hover-background-color: lavender;
    --ds-auro-dropdown-trigger-container-color: lavender;
    --ds-auro-dropdown-trigger-text-color: darkslateblue;
    --ds-auro-dropdown-trigger-outline-color: transparent;
    --ds-auro-dropdownbib-boxshadow-color: rgba(100, 100, 200, 0.3);
    --ds-auro-dropdownbib-background-color: ghostwhite;
    --ds-auro-dropdownbib-container-color: ghostwhite;
    --ds-auro-dropdownbib-text-color: darkslateblue;
    /* Input tokens */
    --ds-auro-input-border-color: mediumpurple;
    --ds-auro-input-container-color: lavender;
    --ds-auro-input-caret-color: mediumpurple;
    --ds-auro-input-label-text-color: darkslateblue;
    --ds-auro-input-placeholder-text-color: slategray;
    --ds-auro-input-text-color: darkslateblue;
    /* Calendar tokens */
    --ds-auro-calendar-nav-btn-chevron-color: mediumpurple;
    --ds-auro-calendar-month-header-color: darkslateblue;
    --ds-auro-calendar-month-container-color: ghostwhite;
    --ds-auro-calendar-month-divider-color: mediumpurple;
    --ds-auro-calendar-cell-text-color: darkslateblue;
    --ds-auro-calendar-cell-in-range-color: lavender;
    --ds-auro-calendar-cell-border-color: transparent;
    --ds-auro-calendar-cell-container-color: transparent;
  }
&lt;/style&gt;
&lt;auro-datepicker class="token-demo" range&gt;
  &lt;span slot="ariaLabel.bib.close"&gt;Close calendar&lt;/span&gt;
  &lt;span slot="fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="toLabel"&gt;Return&lt;/span&gt;
  &lt;span slot="bib.fullscreen.headline"&gt;Select dates&lt;/span&gt;
  &lt;span slot="bib.fullscreen.fromLabel"&gt;Departure&lt;/span&gt;
  &lt;span slot="bib.fullscreen.toLabel"&gt;Return&lt;/span&gt;
&lt;/auro-datepicker&gt;</code></pre>
<!-- AURO-GENERATED-CONTENT:END -->
</auro-accordion>
